import{j as o}from"./iframe-Dh-fWUF0.js";import{C as p}from"./RadioGroup-DpzWdcF5.js";import{B as m}from"./index-BrccoWah.js";import{P as l}from"./index-Bl1qstA-.js";import{T as n}from"./index-BQyDrAgu.js";import{c as e,d as i}from"./index-DQhyS6Hi.js";import{G as d}from"./index-TOGz-bBL.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-BnT0R3Fx.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-XrQuSnhM.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-DrSymo2o.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-CyTE-oyx.js";import"./styled-9B1cU4XM.js";import"./IconButton-C7r_oq2w.js";import"./memoTheme-DgWccMyk.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-B0jv5Pta.js";import"./useTimeout-DF4ULUML.js";import"./TransitionGroupContext-k3inM1uA.js";import"./useForkRef-D9qWmPFT.js";import"./useEventCallback-DY14pRI-.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-FmV9bqU3.js";import"./Tooltip-3GV-OqDu.js";import"./useTheme-BGx6lwNS.js";import"./useSlot-BZgQaZ9n.js";import"./mergeSlotProps-DPC_DWPO.js";import"./useControlled-B-RQaxia.js";import"./getReactElementRef-DcjYD0D8.js";import"./Portal-Bsmgd8p8.js";import"./utils-Dqt_a_8a.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BBxvGbmM.js";import"./Button-DueTLnw-.js";import"./Paper-Dbew9Luy.js";import"./Typography-6GhpU__1.js";import"./index-MVgG_W0q.js";import"./index-C6aZe7L5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BspBx8IX.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-DRZXfwSY.js";import"./formControlState-Dq1zat_P.js";import"./Select-CS4KuzwQ.js";import"./SelectFocusSourceContext-YWY6rCG-.js";import"./Popover-D1wS_O0H.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-DSChS5Cf.js";import"./debounce-Be36O1Ab.js";import"./Modal-6MisMrV-.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-5-8SV1Ir.js";import"./Fade-bghSl7pS.js";import"./List-CUpbkGSB.js";import"./createSvgIcon-B_BC655n.js";import"./OutlinedInput-DSFziOJ4.js";import"./FormHelperText-BR2fJJAV.js";import"./FormControlLabel-DwsfVjFd.js";import"./Switch-BTeognSJ.js";import"./SwitchBase-DX7BnGFx.js";import"./Radio-BCaNSY_6.js";import"./RadioGroup-BzZk8Kc3.js";import"./FormGroup-BOyg3uxs.js";import"./Stack-ho7kIQCq.js";import"./styled-Cx3W2MIp.js";import"./Box-ftCmHUD3.js";import"./Divider-CLY1TkCl.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-CzYK_i4-.js";import"./Container-FznuqRp4.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
