import{j as o}from"./iframe-DEwNl1IT.js";import{C as p}from"./RadioGroup-lPvXM1Ti.js";import{B as m}from"./index-DTc40CnK.js";import{P as l}from"./index-QTVHpDTl.js";import{T as n}from"./index-Cbw5ZG8W.js";import{c as e,d as i}from"./index-hKJYi9i0.js";import{G as d}from"./index-AiP6uNAS.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-DjqzegsI.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-Cqejuh5Y.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-M5_Rt5a-.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-DQNYUH2B.js";import"./styled-DdHYw6NL.js";import"./IconButton-RkphIPYI.js";import"./memoTheme-C6aXkHSj.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-QS9N4iZe.js";import"./useTimeout-Bqzidk-z.js";import"./TransitionGroupContext-r6ENrZua.js";import"./useForkRef-a_yXsRRH.js";import"./useEventCallback-D7_boqTZ.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-De-WjXIH.js";import"./Tooltip-BeL3erH5.js";import"./useTheme-CeJBKDgs.js";import"./useSlot-XIS2BuMi.js";import"./mergeSlotProps-GV2bM70s.js";import"./useControlled-Cb-TnRBP.js";import"./getReactElementRef-CWyjPX9r.js";import"./Portal-1f_d1lX5.js";import"./utils-DNZV8bY7.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BhFa_Mle.js";import"./Button-CMbTLkUB.js";import"./Paper-BocgvzFt.js";import"./Typography-CyI4pVrr.js";import"./index-MVgG_W0q.js";import"./index-Bmk50wQa.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BmZDOV7P.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C45lTTAU.js";import"./formControlState-Dq1zat_P.js";import"./Select-CygdYZME.js";import"./SelectFocusSourceContext-BPAMHTrr.js";import"./Popover-B2QNnhfQ.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-Cp_hEXnt.js";import"./debounce-Be36O1Ab.js";import"./Modal-B5Ho5yv3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-HkbMVcKW.js";import"./Fade-BsxdgwrO.js";import"./List-BnXEh5U5.js";import"./createSvgIcon--xgfodYY.js";import"./OutlinedInput-xh7SGWO0.js";import"./FormHelperText-KGtu49wu.js";import"./FormControlLabel-DzJdfFif.js";import"./Switch-DK0mbo1d.js";import"./SwitchBase-CtwR39a7.js";import"./Radio-DI3GyzGD.js";import"./RadioGroup-CzcE3jJL.js";import"./FormGroup-Cytd0jkc.js";import"./Stack-BdH_g2KO.js";import"./styled-CvUbM0bz.js";import"./Box-DQU2eVjh.js";import"./Divider-DcUUqedo.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-CNNmiLPu.js";import"./Container-CH-DVXBq.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
