import{j as o}from"./iframe-Akyif_kJ.js";import{C as p}from"./RadioGroup-Dj6fqUuy.js";import{B as m}from"./index-DZvU3Hu2.js";import{P as l}from"./index-Z1r483Fj.js";import{T as n}from"./index-CN_7b8j_.js";import{c as e,d as i}from"./index-zofblyTf.js";import{G as d}from"./index-C9AslKut.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-cp8_RD0d.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-evGbmKSY.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-Cqwu2H0L.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-DKkcxK9i.js";import"./styled-BZWw2CFZ.js";import"./IconButton-B31PN2aj.js";import"./memoTheme-qmxIQ4vo.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Q09GQk8h.js";import"./useTimeout-BtGpDnrK.js";import"./TransitionGroupContext-WkQj1cvZ.js";import"./useForkRef-DTT5PF9b.js";import"./useEventCallback-DfQMfYJx.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BVi2wpTV.js";import"./Tooltip-L3NiaF3l.js";import"./useTheme-CU-m3mq5.js";import"./useSlot-Drtt_zIu.js";import"./mergeSlotProps-C33r8Mqn.js";import"./useControlled-Ckn8xOEF.js";import"./getReactElementRef-pzpRJrnL.js";import"./Portal-DjC2crGS.js";import"./utils-CEepg3ir.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-J2hObZn_.js";import"./Button-BDDhK6_u.js";import"./Paper-xQE2rAlv.js";import"./Typography-FySsQQB0.js";import"./index-MVgG_W0q.js";import"./index-mk8DV2VX.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-3tfi4tUo.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C6kLYScR.js";import"./formControlState-Dq1zat_P.js";import"./Select-W4THulFY.js";import"./SelectFocusSourceContext-CNbsO8QP.js";import"./Popover-BWBoi7D4.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-DmVl7F0Y.js";import"./debounce-Be36O1Ab.js";import"./Modal-BvzS5kuj.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-BhA8IW4H.js";import"./Fade-Cn2AzItT.js";import"./List-B55wK5h3.js";import"./createSvgIcon-ChsBgcwG.js";import"./OutlinedInput-Bjw2rcy7.js";import"./FormHelperText-C2bpraZW.js";import"./FormControlLabel-puxzIniE.js";import"./Switch-B-V6wr3h.js";import"./SwitchBase-CVgg4ph0.js";import"./Radio-ogE8CeGu.js";import"./RadioGroup-nA7bEaip.js";import"./FormGroup-C6qQA778.js";import"./Stack-CrsDj4tD.js";import"./styled-DvPHQ18W.js";import"./Box-D7_P3ttj.js";import"./Divider-CDgpM1yM.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-DveAs5KW.js";import"./Container-CGGhhqdu.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledRadioGroupProps) => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledRadioGroup {...args}>
            <FormControlLabel control={<Radio />} label="N/A" value="N/A" />
            <FormControlLabel control={<Radio />} label="Yes" value="Yes" />
            <FormControlLabel control={<Radio />} label="No" value="No" />
          </ControlledRadioGroup>
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledRadioGroup',
    label: 'Radio Group'
  }
}`,...t.parameters?.docs?.source}}};const Eo=["_ControlledRadioGroup"];export{t as _ControlledRadioGroup,Eo as __namedExportsOrder,zo as default};
